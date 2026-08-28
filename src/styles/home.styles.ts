import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 16,
  },

  bannerImage: {
    position: 'absolute',
    left: 0,
    bottom: 0,
    width: 150,
    height: 117,
    resizeMode: 'contain',
  },

  header: {
    marginTop: 55,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  logo: {
    fontSize: 20,
    fontWeight: '700',
    color: '#222222',
  },

  subtitle: {
    fontSize: 12,
    color: '#777777',
    marginTop: 3,
  },

  fire: {
    fontSize: 14,
  },

  search: {
    height: 42,
    backgroundColor: '#F5F5F5',
    borderRadius: 12,
    justifyContent: 'center',
    paddingHorizontal: 14,
    marginTop: 18,
  },

  searchText: {
    color: '#999999',
    fontSize: 13,
  },

  banner: {
    backgroundColor: '#0C3BDD',
    borderRadius: 25,
    height: 152,
    marginTop: 16,
    position: 'relative',
    overflow: 'hidden',
  },

  bannerContent: {
    position: 'absolute',
    right: 32,
    top: 25,
    width: 255,
    alignItems: 'flex-end',
  },

  bannerTitle: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: '500',
    lineHeight: 26,
    textAlign: 'right',
  },

  button: {
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    paddingVertical: 8,
    paddingHorizontal: 14,
    marginTop: 18,
  },

  buttonText: {
    color: '#0C3BDD',
    fontSize: 16,
    fontWeight: '500',
  },

  sectionTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: '#222222',
    marginTop: 22,
    marginBottom: 12,
  },

    categories: {
    flexDirection: 'row',
    gap: 16,
    marginTop: 16,
   },

    category: {
    width: 124,
    height: 89,
    borderRadius: 20,
    backgroundColor: '#EEE9FF',
    alignItems: 'center',
    justifyContent: 'center',
   },

  emoji: {
    fontSize: 32,
   },

  categoryTitle: {
    fontSize: 11,
    color: '#555555',
    marginTop: 7,
  },

  categoryImage: {
  width: 42,
  height: 42,
  resizeMode: 'contain',
},

  quiz: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F7F7F7',
    borderRadius: 14,
    padding: 14,
    marginBottom: 30,
  },

  quizEmoji: {
    fontSize: 35,
    marginRight: 14,
  },

  quizTitle: {
  fontSize: 15,
  color: 'rgba(0, 0, 0, 0.72)',
},

  quizSubtitle: {
  fontSize: 15,
  color: '#ABABAB',
  marginTop: 4,
},

  quizList: {
  gap: 12,
},

quizCard: {
  height: 96,
  backgroundColor: '#FFFFFF',
  borderRadius: 24,
  flexDirection: 'row',
  alignItems: 'center',
  paddingHorizontal: 16,
  overflow: 'hidden',

  shadowColor: '#000000',
  shadowOffset: {
    width: 0,
    height: 3,
  },
  shadowOpacity: 0.03,
  shadowRadius: 2,
  elevation: 2,
},

quizImage: {
  width: 84,
  height: 127,
  resizeMode: 'cover',
},

quizText: {
  flex: 1,
  marginLeft: 16,
},

arrow: {
  fontSize: 25,
  color: '#525252',
  marginLeft: 8,
},

});